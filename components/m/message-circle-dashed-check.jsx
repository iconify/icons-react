import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/pd_uf4bad.css';
import '../../css/z/zhhu7q86b.css';
import '../../css/z/zau9_n4lk.css';
import '../../css/o/o_0zzbb2z.css';
import '../../css/z/zfazvzbjo.css';
import '../../css/s/su6wf-3nh.css';
import '../../css/z/zpw3-tbed.css';
import '../../css/l/l3l3wu48v.css';
import '../../css/z/zg21cs7lx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="pd_uf4bad"/><path class="zhhu7q86b"/><path class="zau9_n4lk"/><path class="o_0zzbb2z"/><path class="zfazvzbjo"/><path class="su6wf-3nh"/><path class="zpw3-tbed"/><path class="l3l3wu48v"/><path class="zg21cs7lx"/></g>`,
		"fallback": "kineticons:message-circle-dashed-check",
	});
}

export default Component;
