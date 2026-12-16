import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/l/lmwx2op8z.css';
import '../../css/w/wq5wtyrgc.css';
import '../../css/f/fvt7f2b3w.css';
import '../../css/b/b2--pz29k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="lmwx2op8z"/><path class="wm-shine wq5wtyrgc"/><path class="fvt7f2b3w"/><path class="b2--pz29k wm-deco"/></g>`,
		"fallback": "withicons-kawaii:music-2",
	});
}

export default Component;
