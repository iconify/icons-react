import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/v/v93aebb5f.css';
import '../../css/z/z866mjqpt.css';
import '../../css/o/o21hzcbyr.css';
import '../../css/u/ulyssebwi.css';
import '../../css/o/o9e2nybih.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="v93aebb5f"/><path class="z866mjqpt"/><path class="o21hzcbyr"/><path class="ulyssebwi"/><path class="o9e2nybih"/></g>`,
		"fallback": "matita:locate",
	});
}

export default Component;
