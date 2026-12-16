import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tzd6heb8o.css';
import '../../css/i/ii03iachu.css';
import '../../css/t/t6x4nicxz.css';
import '../../css/j/j_-c6wgym.css';

const viewBox = {"width":48,"height":48};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tzd6heb8o"/><path class="ii03iachu"/><path class="t6x4nicxz"/><path class="j_-c6wgym"/>`,
		"fallback": "thesvg-color:zectrix",
	});
}

export default Component;
