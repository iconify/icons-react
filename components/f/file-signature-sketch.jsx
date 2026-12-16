import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/t/tk-3lxw9a.css';
import '../../css/t/tkhgejb7k.css';
import '../../css/k/kaagb7bxf.css';
import '../../css/j/jz775qb-c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="tk-3lxw9a"/><path class="tkhgejb7k wm-a"/><path class="kaagb7bxf wm-k"/><path class="jz775qb-c wm-a"/></g>`,
		"fallback": "withicons:file-signature-sketch",
	});
}

export default Component;
