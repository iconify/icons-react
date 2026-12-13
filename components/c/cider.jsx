import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/thictv51m.css';
import '../../css/l/lweiywb4e.css';
import '../../css/i/if9ytvyof.css';

const viewBox = {"width":380,"height":380};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<circle class="thictv51m"/><circle class="lweiywb4e"/><path class="if9ytvyof"/>`,
		"fallback": "thesvg-color:cider",
	});
}

export default Component;
