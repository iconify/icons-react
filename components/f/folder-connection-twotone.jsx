import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/in1dviszv.css';
import '../../css/d/dwzkfxx-t.css';
import '../../css/d/diu2gx4cf.css';
import '../../css/c/csv1nf3ai.css';
import '../../css/t/t_lr-gkft.css';
import '../../css/m/m27fmxbja.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="in1dviszv"><path class="dwzkfxx-t"/><path class="diu2gx4cf"/><path class="csv1nf3ai"/><path class="t_lr-gkft"/><path class="m27fmxbja"/></g>`,
		"fallback": "fmicon:folder-connection-twotone",
	});
}

export default Component;
