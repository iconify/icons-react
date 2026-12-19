import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/f48r6gqvq.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/i/i48k44b9w.css';
import '../../css/b/budq01b4p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="f48r6gqvq"/><g class="n52mgrb1s"><path class="i48k44b9w"/><path class="budq01b4p"/></g></g>`,
		"fallback": "fmicon:main-component-twotone",
	});
}

export default Component;
