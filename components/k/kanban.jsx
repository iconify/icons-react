import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/m/mqph4jb9w.css';
import '../../css/u/u810jabeh.css';
import '../../css/b/b80g62tci.css';
import '../../css/k/kbjtmkbps.css';
import '../../css/o/o9_j-v31z.css';
import '../../css/o/otij-vett.css';
import '../../css/o/oq-5u-bhj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="mqph4jb9w"/><path class="u810jabeh wm-a"/><path class="b80g62tci wm-a"/><path class="kbjtmkbps wm-a"/><path class="o9_j-v31z wm-shine"/><path class="otij-vett wm-a"/><path class="oq-5u-bhj wm-k"/></g>`,
		"fallback": "withicons-kawaii:kanban",
	});
}

export default Component;
