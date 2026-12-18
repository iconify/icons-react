import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tcno-tq9p.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tcno-tq9p"/>`,
		"fallback": "selfhst:friendica",
	});
}

export default Component;
