import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/eogkwab_a.css';
import '../../css/h/h5ljs8bra.css';
import '../../css/b/boz1ay-3b.css';
import '../../css/i/il1x9vbsn.css';
import '../../css/h/hp7kfvg_p.css';
import '../../css/f/fqgjkac1o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="eogkwab_a"/><path class="h5ljs8bra"/><path class="boz1ay-3b"/><path class="il1x9vbsn"/><path class="hp7kfvg_p"/><path class="fqgjkac1o"/><path class="h5ljs8bra"/></g>`,
		"fallback": "kineticons:file-key-duotone",
	});
}

export default Component;
