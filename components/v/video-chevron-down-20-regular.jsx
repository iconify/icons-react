import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":20,"height":20};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.ksdhftbcq {
  fill: currentColor;
  d: path("M4.5 11a4.5 4.5 0 1 1 0 9a4.5 4.5 0 0 1 0-9m2.854 3.146a.5.5 0 0 0-.708 0L4.5 16.293l-2.146-2.146a.5.5 0 1 0-.708.707l2.5 2.5a.5.5 0 0 0 .708 0l2.5-2.5a.5.5 0 0 0 0-.707M10 4c1.656 0 3 1.344 3 3v.321l3.037-2.097a1.251 1.251 0 0 1 1.961 1.029v7.495a1.25 1.25 0 0 1-1.96 1.028L13 12.68V13a3 3 0 0 1-3 3h-.023a5.6 5.6 0 0 0 0-1H10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v3.208q-.524.149-1 .393V6.999c0-1.656 1.344-3 3-3zm6.998 2.253a.25.25 0 0 0-.393-.206L13 8.536v2.927l3.605 2.49a.25.25 0 0 0 .393-.206z");
}
</style><path class="ksdhftbcq"/>`,
		"fallback": "fluent:video-chevron-down-20-regular",
	});
}

export default Component;
