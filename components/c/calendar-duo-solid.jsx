import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y90l3ubmy.css';
import '../../css/x/xsahmv0bi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="y90l3ubmy"/><path class="xsahmv0bi"/>`,
		"fallback": "pikaicons:calendar-duo-solid",
	});
}

export default Component;
