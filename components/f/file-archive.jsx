import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/a/a-1txkbep.css';
import '../../css/n/ndazxm14i.css';
import '../../css/g/gpeii6bpz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="a-1txkbep"/><path class="ndazxm14i"/><path class="gpeii6bpz"/></g>`,
		"fallback": "matita:file-archive",
	});
}

export default Component;
