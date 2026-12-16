import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xsrg4f38b.css';
import '../../css/x/xiprupbly.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xsrg4f38b"/><circle class="xiprupbly"/>`,
		"fallback": "selfhst:pqcheck",
	});
}

export default Component;
