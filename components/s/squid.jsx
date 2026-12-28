import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/a48aufn_p.css';
import '../../css/c/cygvh8b5n.css';
import '../../css/g/giujdsbvp.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="a48aufn_p"/><path class="cygvh8b5n"/><path class="giujdsbvp"/>`,
		"fallback": "devicon:squid",
	});
}

export default Component;
