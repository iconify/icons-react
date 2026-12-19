import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/l1ruhvbut.css';
import '../../css/m/mvkklacvi.css';
import '../../css/l/lyvy091mr.css';
import '../../css/y/ymz8cv61w.css';
import '../../css/y/ywu29qhmb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="l1ruhvbut"/><path class="mvkklacvi"/><path class="lyvy091mr"/><path class="ymz8cv61w"/><path class="ywu29qhmb"/></g>`,
		"fallback": "fmicon:hierarchy-outline",
	});
}

export default Component;
