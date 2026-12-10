import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.fgic7ybrl {
  fill: currentColor;
  d: path("M1.77 10.26c.224-.294.573-.265.725-.224a.74.74 0 0 1 .307.168c.1.094.198.247.198.45V14.5a.5.5 0 0 1-1 0v-3.042a3.5 3.5 0 0 1-.793.497a.5.5 0 0 1-.414-.91c.467-.213.78-.524.977-.784M5.5 10A1.5 1.5 0 0 1 7 11.5v2a1.5 1.5 0 0 1-3 0v-2A1.5 1.5 0 0 1 5.5 10m4 0a1.5 1.5 0 0 1 1.5 1.5v2a1.5 1.5 0 0 1-3 0v-2A1.5 1.5 0 0 1 9.5 10M9 4.5A1.5 1.5 0 0 0 10.5 6H14v7.5a1.5 1.5 0 0 1-1.5 1.5h-1.004c.315-.418.504-.936.504-1.5v-2a2.5 2.5 0 0 0-4.5-1.496a2.494 2.494 0 0 0-3.5-.5V2.5A1.5 1.5 0 0 1 5.5 1H9zM5.5 11a.5.5 0 0 0-.5.5v2a.5.5 0 0 0 1 0v-2a.5.5 0 0 0-.5-.5m4 0a.5.5 0 0 0-.5.5v2a.5.5 0 0 0 1 0v-2a.5.5 0 0 0-.5-.5m4.25-6H10.5a.5.5 0 0 1-.5-.5V1.25z");
}
</style><path class="fgic7ybrl"/>`,
		"fallback": "fluent:document-100-16-filled",
	});
}

export default Component;
