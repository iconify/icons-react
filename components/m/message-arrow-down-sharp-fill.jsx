import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.kr_1slysm {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M9.7234 19.8057L5.4389 21.8985C4.8104 22.2055 4.0689 21.7889 4.0043 21.0924L3.6081 16.825C1.9807 15.2413 1 13.081 1 11C1 6.1011 6.1264 2 12 2C17.8736 2 23 6.1011 23 11C23 15.8989 17.8736 20 12 20C11.2503 20 10.4661 19.9328 9.7234 19.8057ZM11 11.5858L9.4142 10L8 11.4142L11.2929 14.7071C11.6834 15.0976 12.3166 15.0976 12.7071 14.7071L16 11.4142L14.5858 10L13 11.5858L13 7L11 7Z");
}
</style><path clip-rule="evenodd" class="kr_1slysm"/>`,
		"fallback": "keyline-icons:message-arrow-down-sharp-fill",
	});
}

export default Component;
