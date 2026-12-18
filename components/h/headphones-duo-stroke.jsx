import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gpigsit-x.css';
import '../../css/x/xizug4jek.css';
import '../../css/x/xcnhm9b7a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gpigsit-x"/><path class="xizug4jek"/><path class="xcnhm9b7a"/>`,
		"fallback": "pikaicons:headphones-duo-stroke",
	});
}

export default Component;
