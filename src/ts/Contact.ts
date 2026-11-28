import { computed, defineComponent, ref } from 'vue'
import SocialIcon from '@/components/SocialIcon.vue'
import { contactChannels, type Channel } from '@/ts/Contacts'
import { profile } from '@/ts/Profile'

export default defineComponent({
  name: 'ContactSection',
  components: { SocialIcon },
  setup() {
    const { name, status } = profile

    const hoveredChannel = ref<Channel['id'] | null>(null)
    const activeChannel = computed(() => hoveredChannel.value ?? '...')

    return { name, status, contactChannels, hoveredChannel, activeChannel }
  },
})