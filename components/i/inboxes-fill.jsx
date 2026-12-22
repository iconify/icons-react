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
		"content": `<style>.b_b_8tb7y {
  fill: currentColor;
  d: path("m2.051 8.684l1-3c.127-.381.254-.763.396-1.139C3.883 3.391 4.577 2.001 6 2h12c1.423.001 2.117 1.391 2.553 2.545c.142.376.269.758.396 1.139l.999 2.999l.001.001A1 1 0 0 1 22 9v5h-5c-1.039 0-1.992.578-2.707 1.293c-.313.312-.825.707-1.293.707h-2c-.468 0-.98-.395-1.293-.707C8.992 14.578 8.039 14 7 14H2V9a1 1 0 0 1 .051-.316m17-2.368a28 28 0 0 0-.369-1.064a6 6 0 0 0-.369-.829c-.078-.141-.166-.294-.292-.399L17.99 4H6.01c-.127.076-.254.298-.323.423a6 6 0 0 0-.369.829c-.132.351-.251.708-.369 1.064L4.387 8H7c1.039 0 1.992.578 2.707 1.293c.313.312.825.707 1.293.707h2c.468 0 .98-.395 1.293-.707C15.008 8.578 15.961 8 17 8h2.613ZM7 16c.468 0 .98.395 1.293.707C9.008 17.422 9.961 18 11 18h2c1.039 0 1.992-.578 2.707-1.293c.313-.312.825-.707 1.293-.707h5v3a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3v-3Z");
}
</style><path class="b_b_8tb7y"/>`,
		"fallback": "coolicons:inboxes-fill",
	});
}

export default Component;
