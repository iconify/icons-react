import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bpkqkccnr.css';
import '../../css/d/d5_thbkmw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bpkqkccnr"/><path class="d5_thbkmw"/>`,
		"fallback": "pikaicons:linkedin",
	});
}

export default Component;
