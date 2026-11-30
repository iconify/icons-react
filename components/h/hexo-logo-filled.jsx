import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/k8v2lwb_a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="k8v2lwb_a"/>`,
		"fallback": "kineticons:hexo-logo-filled",
	});
}

export default Component;
