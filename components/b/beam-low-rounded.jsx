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
		"content": `<style>.uxigi4m9o {
  fill: currentColor;
  d: path("M20 12q0 .212-.01.444q-.01.233-.015.467q-.03.622-.474 1.052t-1.067.472l-12.713.798q-.709.05-1.215-.43Q4 14.324 4 13.617v-3.253q0-.707.506-1.186q.506-.48 1.215-.43l12.714.798q.62.041 1.06.474q.44.432.48 1.05q.006.253.016.486q.009.233.009.444");
}
</style><path class="uxigi4m9o"/>`,
		"fallback": "material-symbols-light:beam-low-rounded",
	});
}

export default Component;
