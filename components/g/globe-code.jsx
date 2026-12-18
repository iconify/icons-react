import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/n-_53s6qb.css';
import '../../css/k/knlrajb4z.css';
import '../../css/o/o-bfgcctu.css';
import '../../css/h/hzl1jkbeq.css';
import '../../css/w/whdq212lk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="n-_53s6qb"/><path class="knlrajb4z"/><path class="o-bfgcctu"/><path class="hzl1jkbeq"/><path class="whdq212lk"/></g>`,
		"fallback": "kubai-line:globe-code",
	});
}

export default Component;
