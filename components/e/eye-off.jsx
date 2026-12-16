import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/r/ruo5fdb7x.css';
import '../../css/y/yawtulk4w.css';
import '../../css/u/ua1vo1bbb.css';
import '../../css/c/c_badf2-m.css';
import '../../css/z/z7x7p3bjq.css';
import '../../css/j/jgtis7b9v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="ruo5fdb7x"/><path class="wm-shine yawtulk4w"/><path class="ua1vo1bbb wm-k"/><path class="c_badf2-m wm-a"/><path class="wm-s z7x7p3bjq"/><path class="jgtis7b9v wm-deco"/></g>`,
		"fallback": "withicons-kawaii:eye-off",
	});
}

export default Component;
