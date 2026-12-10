import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":20,"height":20};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.ep69inbzs {
  fill: currentColor;
  d: path("M14 2a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM6.875 14a.375.375 0 0 0-.375.375v.75c0 .207.168.375.375.375h.75A.375.375 0 0 0 8 15.125v-.75A.375.375 0 0 0 7.625 14zm2.75 0a.375.375 0 0 0-.375.375v.75c0 .207.168.375.375.375h.75a.375.375 0 0 0 .375-.375v-.75a.375.375 0 0 0-.375-.375zm2.75 0a.375.375 0 0 0-.375.375v.75c0 .207.168.375.375.375h.75a.375.375 0 0 0 .375-.375v-.75a.375.375 0 0 0-.375-.375zM10 4.5a.5.5 0 0 0-.419.227l-.034.062l-3.25 7a.5.5 0 0 0 .906.422L8.23 10h3.542l1.026 2.21a.5.5 0 0 0 .906-.42l-3.25-7A.5.5 0 0 0 10 4.5M11.307 9H8.693L10 6.187z");
}
</style><path class="ep69inbzs"/>`,
		"fallback": "fluent:document-theme-20-filled",
	});
}

export default Component;
