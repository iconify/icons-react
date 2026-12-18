import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/goy4qubnr.css';
import '../../css/b/bk8o15b4j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="goy4qubnr"/><path class="bk8o15b4j"/>`,
		"fallback": "pikaicons:shield-contrast",
	});
}

export default Component;
