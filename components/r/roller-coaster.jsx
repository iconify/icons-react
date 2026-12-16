import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kl3j5fbcb.css';
import '../../css/n/nf33xwhmd.css';
import '../../css/i/iohfsny-u.css';
import '../../css/j/jm5diqjmt.css';
import '../../css/l/lhso2xb9l.css';
import '../../css/k/kpqjsfbux.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kl3j5fbcb wm-shadow"/><path class="nf33xwhmd wm-k"/><path class="iohfsny-u wm-k"/><path class="jm5diqjmt wm-k"/><path class="lhso2xb9l wm-s"/><path class="kpqjsfbux wm-s"/>`,
		"fallback": "withicons-pastel:roller-coaster",
	});
}

export default Component;
