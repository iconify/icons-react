import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hot_u2bxm.css';
import '../../css/n/n1mjunbsu.css';
import '../../css/a/ajli--bco.css';
import '../../css/y/yzou8kbog.css';

const viewBox = {"width":145,"height":145,"left":-0.8,"top":0.1};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hot_u2bxm"/><g class="n1mjunbsu"><circle class="ajli--bco"/><path class="yzou8kbog"/></g>`,
		"fallback": "thesvg-color:wizebot",
	});
}

export default Component;
