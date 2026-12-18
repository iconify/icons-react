import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/g525dbc4d.css';
import '../../css/e/edxnb2met.css';
import '../../css/u/ua10nn2pp.css';
import '../../css/e/e32xfxbzm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="g525dbc4d"/><path class="edxnb2met"/><path class="ua10nn2pp"/><path class="e32xfxbzm"/>`,
		"fallback": "pikaicons:grid-dashboard-circle-solid",
	});
}

export default Component;
