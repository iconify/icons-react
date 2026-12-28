import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mftew__1g.css';
import '../../css/d/dbhru-m6t.css';
import '../../css/f/fs4xfcb-d.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mftew__1g"/><path class="dbhru-m6t"/><path class="fs4xfcb-d"/>`,
		"fallback": "flag:mr-4x3",
	});
}

export default Component;
