import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/dur3o2b9a.css';
import '../../css/z/z2owcnb2l.css';
import '../../css/q/q8vdfbk1f.css';
import '../../css/r/rq0acdbhu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="dur3o2b9a"/><path class="wm-s z2owcnb2l"/><path class="q8vdfbk1f wm-s"/><path class="rq0acdbhu"/></g>`,
		"fallback": "withicons:folder-cog-duo",
	});
}

export default Component;
