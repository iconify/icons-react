import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/b7d9o98st.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="b7d9o98st"/>`,
		"fallback": "lucide-extended:salad-filled",
	});
}

export default Component;
