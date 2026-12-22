import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/q-vzrc49l.css';
import '../../css/k/kl_pzibwv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="q-vzrc49l"/><path clip-rule="evenodd" class="kl_pzibwv"/>`,
		"fallback": "lucide-extended:circle-letter-p-off-filled",
	});
}

export default Component;
