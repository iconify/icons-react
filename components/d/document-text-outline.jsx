import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/g56bh1bhs.css';
import '../../css/j/jf55bgb_a.css';
import '../../css/a/ame31xb3f.css';
import '../../css/h/hzp2ouboz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="g56bh1bhs"/><path class="jf55bgb_a"/><path class="ame31xb3f"/><path class="hzp2ouboz"/></g>`,
		"fallback": "fmicon:document-text-outline",
	});
}

export default Component;
