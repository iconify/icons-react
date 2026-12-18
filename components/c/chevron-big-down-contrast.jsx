import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/g_e37wixe.css';
import '../../css/u/uc_8hzgxw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="g_e37wixe"/><path class="uc_8hzgxw"/>`,
		"fallback": "pikaicons:chevron-big-down-contrast",
	});
}

export default Component;
