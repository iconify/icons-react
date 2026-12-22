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
		"content": `<style>.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.o2yt9o3rn {
  stroke-opacity: 0.4;
  d: path("M7 7v10m5-10v10m5-10v10");
}

.vt6irpbfs {
  d: path("M12 7H4c-.23 0-.296-.313-.086-.406l7.274-3.233a2 2 0 0 1 1.624 0l7.274 3.233c.21.093.143.406-.086.406zM5 21v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3M3 21h18");
}
</style><g class="nrj6p8qat"><path class="o2yt9o3rn"/><path class="vt6irpbfs"/></g>`,
		"fallback": "coolicons:courthouse-duocolor",
	});
}

export default Component;
