import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y5vgbcb_s.css';
import '../../css/v/verd89bjs.css';
import '../../css/i/immm6bbzy.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="y5vgbcb_s"/><path class="verd89bjs"/><path class="immm6bbzy"/>`,
		"fallback": "flag:fo-4x3",
	});
}

export default Component;
