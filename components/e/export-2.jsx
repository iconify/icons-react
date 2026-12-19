import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lhyx2vbqt.css';
import '../../css/u/uidcqmb6n.css';
import '../../css/o/ofc2ikjoc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="lhyx2vbqt"/><path class="uidcqmb6n"/><path class="ofc2ikjoc"/></g>`,
		"fallback": "fmicon:export-2",
	});
}

export default Component;
