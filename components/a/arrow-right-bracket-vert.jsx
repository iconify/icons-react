import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cis7u_jnw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cis7u_jnw"/>`,
		"fallback": "qingicon:arrow-right-bracket-vert",
	});
}

export default Component;
