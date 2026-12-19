import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/g1fas6buw.css';
import '../../css/s/sebl4537t.css';
import '../../css/p/p2tt85bvj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="g1fas6buw"/><path class="sebl4537t"/><path class="p2tt85bvj"/></g>`,
		"fallback": "fmicon:text-outline",
	});
}

export default Component;
