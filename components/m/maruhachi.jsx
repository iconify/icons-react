import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":48,"height":48};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.gufmnq41p {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M42.5 15.533a16 16 0 0 0-3.133-.334c-3.155-.024-6.32.871-8.97 2.588a16.3 16.3 0 0 0-6.336 7.857c-.337.89-.591 1.811-.764 2.746a17.6 17.6 0 0 0-4.719.057a17.8 17.8 0 0 0-7.066 2.68a17.8 17.8 0 0 0-4.446 4.142A17.4 17.4 0 0 0 5.5 37.747");
}

.lcu6v0b6r {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M11.5 5.5h31v33c0 2.216-1.784 4-4 4h-33v-31c0-3.324 2.676-6 6-6");
}

.y0b9d3bcf {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m42.5 16.813l-.342-.01a14.8 14.8 0 0 0-3.6.375a15 15 0 0 0-6.64 3.473a15 15 0 0 0-4.385 7.187a15 15 0 0 0-.428 5.285a20.6 20.6 0 0 0-4.962-.685a20.8 20.8 0 0 0-9.2 2.01a20.8 20.8 0 0 0-7.382 5.908l-.06.077");
}
</style><path class="lcu6v0b6r"/><path class="y0b9d3bcf"/><path class="gufmnq41p"/>`,
		"fallback": "arcticons:maruhachi",
	});
}

export default Component;
