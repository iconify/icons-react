import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/x/xbbjul4pi.css';
import '../../css/m/m4xa_nbcg.css';
import '../../css/m/mch2v9nke.css';
import '../../css/q/qtngwvhlo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="xbbjul4pi"/><path class="m4xa_nbcg"/><path class="mch2v9nke"/><path class="qtngwvhlo"/></g>`,
		"fallback": "kubai-line:wand",
	});
}

export default Component;
