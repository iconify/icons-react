import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lyl7xhb3m.css';
import '../../css/l/ljbu_wbfl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lyl7xhb3m"/><path class="ljbu_wbfl"/>`,
		"fallback": "pikaicons:map-pin-contrast",
	});
}

export default Component;
