import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/owc5bpb9f.css';
import '../../css/s/s_wp055nf.css';
import '../../css/x/xenr55hzn.css';
import '../../css/s/st7jxwbrg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="owc5bpb9f"/><line x1="9" x2="15" y1="17" y2="17"/><circle class="s_wp055nf"/><circle class="xenr55hzn"/><line x1="9" x2="5.5" y1="13" y2="5.5"/><path class="st7jxwbrg"/></g>`,
		"fallback": "nodo:tow-truck",
	});
}

export default Component;
