import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/b/b4l4yrh0q.css';
import '../../css/f/fxkf5gb0u.css';
import '../../css/p/p2p3h9bal.css';
import '../../css/z/zfpdzzx-o.css';
import '../../css/k/k9piq-mol.css';
import '../../css/l/lx7tudb2k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="b4l4yrh0q wm-shadow"/><path class="fxkf5gb0u"/><path class="p2p3h9bal"/><path class="zfpdzzx-o"/><path class="k9piq-mol"/><path class="lx7tudb2k"/></g>`,
		"fallback": "withicons-retro:file-signature",
	});
}

export default Component;
