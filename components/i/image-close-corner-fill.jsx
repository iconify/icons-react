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
		"content": `<style>.sab6kzbtb {
  fill: currentColor;
  d: path("M5 2h14a3 3 0 0 1 3 3v7.121a1 1 0 0 1-1.249.969a3 3 0 0 0-.747-.09h-3.995a3.02 3.02 0 0 0-2.141.882l-.002-.002a3 3 0 0 0-.184.205a.024.024 0 0 0-.031-.001a.93.93 0 0 1-.537.188a.92.92 0 0 1-.547-.155a.03.03 0 0 0-.032.003l-.194-.194l-2.634-2.633a2.415 2.415 0 0 0-3.414 0L2 15.586V5a3 3 0 0 1 3-3m6.158 5.221a2 2 0 1 0 3.684 1.558a2 2 0 0 0-3.684-1.558m-2.865 5.486l4.2 4.2a1 1 0 0 0 .213.163q-.008.017.005.03c.135.131.228.3.265.484q.005.019.024.02v2.401c-.001.251.029.503.09.746A1 1 0 0 1 12.121 22H5a3 3 0 0 1-3-3v-.676a1 1 0 0 0 .293-.203l5.414-5.414a.415.415 0 0 1 .586 0m8.414 2.586L18 16.586l1.293-1.293a.999.999 0 1 1 1.414 1.414L19.414 18l1.293 1.293a.999.999 0 1 1-1.414 1.414L18 19.414l-1.293 1.293a.999.999 0 1 1-1.414-1.414L16.586 18l-1.293-1.293a.999.999 0 1 1 1.414-1.414");
}
</style><path class="sab6kzbtb"/>`,
		"fallback": "coolicons:image-close-corner-fill",
	});
}

export default Component;
