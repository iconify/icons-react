import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/h/homsdbwhd.css';
import '../../css/j/j3uu68b4u.css';
import '../../css/a/ajyrhpbqu.css';
import '../../css/c/cgz0z89vt.css';
import '../../css/y/ymlseu3_n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="homsdbwhd"/><path class="j3uu68b4u wm-shine"/><path class="ajyrhpbqu wm-k"/><path class="cgz0z89vt wm-a"/><path class="wm-deco ymlseu3_n"/></g>`,
		"fallback": "withicons-kawaii:feather",
	});
}

export default Component;
