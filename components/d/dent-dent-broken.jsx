import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/t/tf27-6t4f.css';
import '../../css/d/dhizhccyp.css';
import '../../css/i/id97pyp9a.css';
import '../../css/x/x6ciffbos.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="tf27-6t4f"/><path class="dhizhccyp"/><path class="id97pyp9a"/><path class="x6ciffbos"/></g>`,
		"fallback": "fmicon:dent-dent-broken",
	});
}

export default Component;
