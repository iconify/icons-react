import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pc--lu46s.css';
import '../../css/m/m1xbfebow.css';
import '../../css/h/ho2dnqzdg.css';
import '../../css/m/myvnq5wys.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pc--lu46s"/><path class="m1xbfebow"/><path class="ho2dnqzdg"/><path class="myvnq5wys"/>`,
		"fallback": "flag:jm-4x3",
	});
}

export default Component;
