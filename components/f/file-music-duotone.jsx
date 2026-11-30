import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/ppvfa4b2s.css';
import '../../css/b/b8-dkwo4t.css';
import '../../css/v/vybouiput.css';
import '../../css/b/boz1ay-3b.css';
import '../../css/z/zan-rvb0w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ppvfa4b2s"/><path class="b8-dkwo4t"/><path class="vybouiput"/><path class="boz1ay-3b"/><path class="zan-rvb0w"/><path class="b8-dkwo4t"/></g>`,
		"fallback": "kineticons:file-music-duotone",
	});
}

export default Component;
