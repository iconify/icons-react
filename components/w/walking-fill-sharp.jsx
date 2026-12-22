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
		"content": `<style>.gir-vub_k {
  fill: currentColor;
  d: path("M11 5a2 2 0 1 1 3.999-.001A2 2 0 0 1 11 5m1.832 4.445l1.853 2.779l1.762.882a1 1 0 1 1-.894 1.788l-2-1a1 1 0 0 1-.385-.339l-.661-.992l-.459 2.297l2.846 5.693a1 1 0 1 1-1.788.894L11 17.236l-2.106 4.211a1 1 0 1 1-1.788-.894l2.94-5.88l.5-2.502l-.706.471l-.891 2.674a1.001 1.001 0 0 1-1.898-.632l1-3c.071-.211.209-.393.394-.516l3-2a1 1 0 0 1 1.387.277");
}
</style><path class="gir-vub_k"/>`,
		"fallback": "coolicons:walking-fill-sharp",
	});
}

export default Component;
