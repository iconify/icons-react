import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/d/dhjw8b08q.css';
import '../../css/u/u092u7bxi.css';
import '../../css/b/b38m3cbmc.css';
import '../../css/o/o1f29_eko.css';
import '../../css/e/e-gsjcw2p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="dhjw8b08q"/><path class="u092u7bxi wm-shine"/><path class="b38m3cbmc wm-k"/><path class="o1f29_eko wm-a"/><path class="e-gsjcw2p wm-deco"/></g>`,
		"fallback": "withicons-kawaii:sailboat",
	});
}

export default Component;
