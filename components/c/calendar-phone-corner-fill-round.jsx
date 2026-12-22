import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.cjv8pfb9s {
  fill: currentColor;
  d: path("M9 3v1h6V3a1 1 0 0 1 2 0v1.099A5.02 5.02 0 0 1 20.901 8H3.099A5.02 5.02 0 0 1 7 4.099V3a1 1 0 0 1 2 0m1.209 7q.001.02.02.024c.288.06.532.251.659.517a.94.94 0 0 1-.008.837a.023.023 0 0 0 .006.03A3.87 3.87 0 0 0 10 13.93c0 2.061.636 4.072 1.819 5.759a1 1 0 0 1 .181.573V21a1 1 0 0 1-1 1H8a5 5 0 0 1-5-5v-7Zm3.68 2h.444c.601 0 1.172.206 1.65.565c.477.358.835.845 1.057 1.397c.349.875.522 2.062-.182 2.815l.809.809c.531-.503 1.284-.697 2-.697h.444c.697 0 1.226.479 1.523 1.073c.264.528.366 1.119.366 1.705v.444A1.89 1.89 0 0 1 20.111 22a8 8 0 0 1-3.157-.638a8 8 0 0 1-2.578-1.738a8 8 0 0 1-1.738-2.578A8 8 0 0 1 12 13.889A1.89 1.89 0 0 1 13.889 12");
}
</style><path class="cjv8pfb9s"/>`,
		"fallback": "coolicons:calendar-phone-corner-fill-round",
	});
}

export default Component;
