import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zr9vd4-ii.css';
import '../../css/l/lo-1a0bst.css';
import '../../css/m/m6sqjbctw.css';
import '../../css/t/tog6ipolt.css';
import '../../css/m/mdmxm_bko.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="zr9vd4-ii"><path class="lo-1a0bst"/><path class="m6sqjbctw"/><path class="tog6ipolt"/></g><path class="mdmxm_bko"/>`,
		"fallback": "pikaicons:package-01-duo-solid",
	});
}

export default Component;
