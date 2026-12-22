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
		"content": `<style>.akx6vccti {
  fill: currentColor;
  d: path("M22 12a1 1 0 0 1-1 1h-.002q-.22-.002-.439.028l-.007.001a3 3 0 0 0-1.677.846l-1.293 1.293a1 1 0 0 1-1.175.177a3 3 0 0 0-1.299-.348a2.96 2.96 0 0 0-1.321.254a2.96 2.96 0 0 0-1.078.805a2.96 2.96 0 0 0-.619 1.194a1 1 0 0 1-.968.75H9c-.764 0-1.728.143-2.293.708l-1 .999a1.71 1.71 0 0 1-1.498.485c-.461-.078-.866-.328-1.193-.655a3.4 3.4 0 0 1-.732-1.116A3.7 3.7 0 0 1 2 17V7a5 5 0 0 1 5-5h10a5 5 0 0 1 5 5Zm-6.293 5.293L17 18.586l3.293-3.293a.999.999 0 1 1 1.414 1.414l-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414");
}
</style><path class="akx6vccti"/>`,
		"fallback": "coolicons:chat-check-corner-fill-round",
	});
}

export default Component;
