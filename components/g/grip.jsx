import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bv5jne_7b.css';
import '../../css/m/mxjw2bs-u.css';
import '../../css/j/jxfnf8bie.css';
import '../../css/c/cxjf4bc6z.css';
import '../../css/y/yewkh3b9f.css';
import '../../css/l/lss9-8b3l.css';
import '../../css/d/d57kqzbic.css';
import '../../css/t/tvq3fs_4q.css';
import '../../css/z/z-fqwdbvr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="bv5jne_7b"/><path class="mxjw2bs-u"/><path class="jxfnf8bie"/><path class="cxjf4bc6z"/><path class="yewkh3b9f"/><path class="lss9-8b3l"/><path class="d57kqzbic"/><path class="tvq3fs_4q"/><path class="z-fqwdbvr"/></g>`,
		"fallback": "kineticons:grip",
	});
}

export default Component;
