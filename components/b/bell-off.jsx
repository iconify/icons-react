import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kk_-qdbqc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kk_-qdbqc"/>`,
		"fallback": "meteor-icons:bell-off",
	});
}

export default Component;
