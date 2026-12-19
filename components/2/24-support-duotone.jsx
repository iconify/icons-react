import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/z/zj2v0fbrp.css';
import '../../css/p/p5b_t4lru.css';
import '../../css/o/ogkk52a5r.css';
import '../../css/n/nhgs4cc9u.css';
import '../../css/a/aw71fym1k.css';
import '../../css/j/ja_9sibvx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="zj2v0fbrp"/><path class="p5b_t4lru"/><path class="ogkk52a5r"/></g><path class="nhgs4cc9u"/><path class="aw71fym1k"/><path class="ja_9sibvx"/></g>`,
		"fallback": "fmicon:24-support-duotone",
	});
}

export default Component;
