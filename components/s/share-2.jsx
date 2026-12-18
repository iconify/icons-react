import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/usfehm76j.css';
import '../../css/z/z1fqlrb8q.css';
import '../../css/l/ly7xry54r.css';
import '../../css/m/mpayz5dfb.css';
import '../../css/d/d532kixkn.css';
import '../../css/r/r025j1b-c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="usfehm76j"/><path class="z1fqlrb8q"/><path class="ly7xry54r"/><path class="mpayz5dfb"/><path class="d532kixkn"/><path class="r025j1b-c"/></g>`,
		"fallback": "biskit:share-2",
	});
}

export default Component;
